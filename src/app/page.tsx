
"use client";

import { useEffect, useState } from "react";
import { 
  Users, 
  Shield, 
  MapPin, 
  Plane, 
  Search, 
  Bell, 
  TrendingUp, 
  History,
  Activity,
  UserCheck,
  Zap,
  Settings,
  MessageSquare,
  FileText,
  Filter,
  BarChart3,
  Clock,
  LayoutDashboard,
  ShieldCheck,
  ClipboardList,
  Crosshair,
  Globe,
  Plus,
  Target
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { StatCard } from "@/components/dashboard/stat-card";
import { ForceTable } from "@/components/dashboard/force-table";
import { AIAlerts } from "@/components/dashboard/ai-alerts";
import { BorderSecurity } from "@/components/dashboard/border-security";
import { InvestigationStats } from "@/components/dashboard/investigation-stats";
import { DisasterResponseTimes } from "@/components/dashboard/disaster-response-times";
import { MartyrsMemorial } from "@/components/dashboard/martyrs-memorial";
import { DataEntryForm } from "@/components/dashboard/data-entry-form";
import { GeographicView } from "@/components/dashboard/geographic-view";
import { StatePoliceTable } from "@/components/dashboard/state-police-table";
import { SECURITY_DASHBOARD_DATA } from "@/lib/data-mock";
import { adminProactiveSecurityAlerts } from "@/ai/flows/admin-proactive-security-alerts-flow";
import { type AdminProactiveSecurityAlertsOutput } from "@/ai/flows/admin-proactive-security-alerts-schemas";
import { useToast } from "@/hooks/use-toast";
import { TRANSLATIONS, LANGUAGES, type LanguageCode } from "@/lib/translations";

export default function SecuritySentinelDashboard() {
  const [aiAlerts, setAiAlerts] = useState<AdminProactiveSecurityAlertsOutput | null>(null);
  const [loadingAI, setLoadingAI] = useState(true);
  const [language, setLanguage] = useState<LanguageCode>('hi');
  const { toast } = useToast();
  const data = SECURITY_DASHBOARD_DATA;

  const t = TRANSLATIONS[language];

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

  const handleActionClick = (actionName: string) => {
    toast({
      title: `${actionName} Protocol Initiated`,
      description: "सुरक्षित कमांड सेंटर से सीधा संपर्क स्थापित किया जा रहा है...",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-12 selection:bg-primary selection:text-background font-body overflow-x-hidden">
      {/* Header / Nav */}
      <header className="border-b border-primary/20 bg-card/80 backdrop-blur-xl sticky top-0 z-50 neon-glow">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => handleActionClick(t.dashboardTitle)}>
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center neon-glow group-hover:scale-110 transition-transform">
              <Shield className="w-8 h-8 text-background" />
            </div>
            <div>
              <h1 className="text-2xl font-headline font-bold leading-none text-primary tracking-tight uppercase">{t.dashboardTitle}</h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1 font-black">SECURITY SENTINEL</p>
            </div>
          </div>
          
          <nav className="hidden xl:flex items-center gap-1">
            {[
              { name: t.home, icon: LayoutDashboard },
              { name: t.police, icon: UserCheck },
              { name: t.paramilitary, icon: Users },
              { name: t.border, icon: ShieldCheck },
              { name: t.disaster, icon: Activity },
              { name: t.investigation, icon: Search },
              { name: t.report, icon: FileText },
              { name: t.settings, icon: Settings }
            ].map((nav) => (
              <Button 
                key={nav.name}
                variant="ghost" 
                size="sm" 
                className="text-muted-foreground hover:text-primary hover:bg-primary/10 flex items-center gap-2 px-3 font-bold uppercase text-[11px] transition-all"
                onClick={() => handleActionClick(nav.name)}
              >
                <nav.icon className="w-4 h-4 active-icon" />
                {nav.name}
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <Select value={language} onValueChange={(val: LanguageCode) => setLanguage(val)}>
              <SelectTrigger className="w-[160px] h-9 bg-primary/5 border-primary/20 text-xs font-bold text-primary active-icon">
                <Globe className="w-3.5 h-3.5 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-card border-primary/20 max-h-[400px]">
                {LANGUAGES.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code} className="text-xs">
                    {lang.nativeName} ({lang.name})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex items-center gap-2">
              <div 
                className="hidden lg:flex items-center px-4 py-1.5 bg-primary/10 border border-primary/30 rounded-md text-xs font-black text-primary mr-2 uppercase tracking-tighter cursor-pointer hover:bg-primary hover:text-background transition-all"
                onClick={() => handleActionClick("Calendar")}
              >
                📅 {data.currentDate}
              </div>
              <Button variant="ghost" size="icon" className="active-icon" onClick={() => handleActionClick("Notifications")}>
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="active-icon" onClick={() => handleActionClick("Secure Messaging")}>
                <MessageSquare className="w-5 h-5" />
              </Button>
              <div className="h-8 w-px bg-white/10 mx-2" />
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-primary uppercase">{t.adminPanel}</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">{t.commandControl}</p>
              </div>
              <div 
                className="w-10 h-10 ml-2 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold cursor-pointer hover:bg-primary hover:text-background transition-all shadow-inner"
                onClick={() => handleActionClick("User Profile")}
              >
                👤
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Search & Actions */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center bg-card/40 p-6 rounded-xl border border-primary/10 backdrop-blur-md">
          <div className="flex flex-1 w-full gap-2">
            <div className="relative w-full max-w-xl group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors active-icon" />
              <Input className="pl-12 h-12 bg-background/50 border-primary/10 focus:border-primary/50 focus:ring-primary/50 transition-all font-medium text-primary placeholder:text-muted-foreground" placeholder={t.searchPlaceholder} />
            </div>
            <Select defaultValue="all" onValueChange={(val) => handleActionClick(`Filter: ${val}`)}>
              <SelectTrigger className="w-[200px] h-12 bg-background/50 border-primary/10 text-primary font-bold active-icon">
                <Filter className="w-4 h-4 mr-2 text-primary" />
                <SelectValue placeholder={t.allForces} />
              </SelectTrigger>
              <SelectContent className="bg-card border-primary/20">
                <SelectItem value="all">{t.allForces}</SelectItem>
                <SelectItem value="police">{t.police}</SelectItem>
                <SelectItem value="bsf">BSF</SelectItem>
                <SelectItem value="crpf">CRPF</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-wrap gap-2">
            <DataEntryForm labels={t} />
            <Button size="sm" variant="outline" className="border-primary/20 hover:border-primary bg-background/30 font-black uppercase text-[10px] tracking-widest active-icon" onClick={() => handleActionClick(t.recruitment)}>
              <UserCheck className="w-4 h-4 mr-2 text-primary" /> {t.recruitment}
            </Button>
            <Button size="sm" variant="outline" className="border-primary/20 hover:border-primary bg-background/30 font-black uppercase text-[10px] tracking-widest active-icon" onClick={() => handleActionClick(t.heliTracking)}>
              <Plane className="w-4 h-4 mr-2 text-primary" /> {t.heliTracking}
            </Button>
            <Button size="sm" variant="outline" className="border-primary/20 hover:border-primary bg-background/30 font-black uppercase text-[10px] tracking-widest active-icon" onClick={() => handleActionClick(t.securityRisk)}>
              <BarChart3 className="w-4 h-4 mr-2 text-primary" /> {t.securityRisk}
            </Button>
            <Button size="sm" variant="outline" className="border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 font-black uppercase text-[10px] tracking-widest active-icon" onClick={() => handleActionClick(t.disasterAlert)}>
              <Zap className="w-4 h-4 mr-2 animate-bounce" /> {t.disasterAlert}
            </Button>
          </div>
        </div>

        {/* Top Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title={t.totalPersonnel}
            value={(data.mainMetrics.totalPersonnel / 100000).toFixed(1) + (language === 'hi' ? " लाख" : " Lakh")}
            subtitle={t.allForces}
            icon={Users}
            trend="+0.5%"
            trendType="up"
            onClick={() => handleActionClick(t.totalPersonnel)}
          />
          <StatCard 
            title={t.policeStations}
            value={data.mainMetrics.policeStations.toLocaleString()}
            subtitle={`▲ ${data.mainMetrics.newPoliceStationsThisYear} ${t.newThisYear}`}
            icon={MapPin}
            trend="Modernizing"
            trendType="up"
            onClick={() => handleActionClick(t.policeStations)}
          />
          <StatCard 
            title={t.borderPosts}
            value={data.mainMetrics.borderPosts.toLocaleString()}
            subtitle={t.activePosts}
            icon={Crosshair}
            trend="Secured"
            trendType="up"
            onClick={() => handleActionClick(t.borderPosts)}
          />
          <StatCard 
            title={t.airAssets}
            value={data.mainMetrics.aircraftHelicopters}
            subtitle={`▲ ${data.mainMetrics.newAircraftThisYear} ${t.newThisYear}`}
            icon={Plane}
            trend="Active"
            trendType="up"
            onClick={() => handleActionClick(t.airAssets)}
          />
        </div>

        {/* AI Section */}
        <section className="bg-primary/5 border border-primary/20 rounded-2xl p-8 relative overflow-hidden group shadow-[0_0_50px_rgba(7,241,214,0.05)] transition-all hover:shadow-[0_0_50px_rgba(7,241,214,0.1)]">
          <div className="absolute top-0 left-0 w-2 h-full bg-primary animate-pulse" />
          <AIAlerts alerts={aiAlerts} isLoading={loadingAI} labels={t} />
        </section>

        {/* Geographic & Tables */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            <GeographicView deployments={data.geographicDeployments} title={t.geographicView} onRegionClick={handleActionClick} />
            <ForceTable forces={data.forceDetails} title={t.forceDetailed} onRowClick={handleActionClick} />
            <StatePoliceTable states={data.statePoliceStatus} title={t.statePoliceStatus} onStateClick={handleActionClick} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* NDRF Section */}
              <Card className="border-primary/20 hover:border-primary/40 transition-all bg-card/40 backdrop-blur-sm shadow-xl">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="font-headline text-xl flex items-center gap-3 text-primary uppercase tracking-tight">
                    <Activity className="w-6 h-6 animate-pulse active-icon" />
                    🚨 {t.ndrfStatus}
                  </CardTitle>
                  <Badge variant="outline" className="border-primary/20 text-primary uppercase text-[10px] font-black active-icon" onClick={() => handleActionClick(t.ndrfStatus)}>{data.ndrfDeployment.totalTeams} Teams Deployed</Badge>
                </CardHeader>
                <div className="px-6 pb-6 space-y-4">
                  {data.ndrfDeployment.teamDeployments.map((team, idx) => (
                    <div 
                      key={idx} 
                      className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5 hover:border-primary/30 hover:bg-primary/5 transition-all group cursor-pointer shadow-sm active:scale-[0.98]"
                      onClick={() => handleActionClick(`NDRF Sector: ${team.region}`)}
                    >
                      <div>
                        <p className="font-black text-sm group-hover:text-primary transition-colors tracking-tight uppercase">{team.region}</p>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">{team.reason}</p>
                      </div>
                      <div className="flex items-center gap-5">
                        <Badge variant="outline" className="font-mono text-primary border-primary/20 px-3 bg-primary/5">{team.teams} T</Badge>
                        <span className="text-2xl hover:scale-150 transition-transform cursor-help">{team.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Police Metrics comparison */}
              <Card className="border-primary/20 hover:border-primary/40 transition-all bg-card/40 backdrop-blur-sm shadow-xl">
                <CardHeader>
                  <CardTitle className="font-headline text-xl flex items-center gap-3 text-primary uppercase tracking-tight">
                    <Target className="w-6 h-6 active-icon" onClick={() => handleActionClick("Ratio Target")} />
                    Police-Population Ratio
                  </CardTitle>
                </CardHeader>
                <div className="px-6 pb-6 space-y-6">
                  <div className="grid grid-cols-1 gap-4">
                    <div 
                      className="p-6 rounded-xl bg-primary/5 border border-primary/20 hover:bg-primary/10 transition-all group cursor-pointer"
                      onClick={() => handleActionClick(t.nationalAvg)}
                    >
                       <p className="text-[10px] uppercase text-muted-foreground font-black tracking-[0.2em] mb-2 border-l-2 border-primary pl-2">{t.nationalAvg}</p>
                       <p className="text-4xl font-black text-primary group-hover:scale-105 transition-transform">{data.nationalPolicePopulationRatioAvg} <span className="text-xs font-normal">{t.perLakh}</span></p>
                    </div>
                    <div className="flex justify-between items-center p-5 rounded-xl bg-white/5 border border-white/10 hover:border-primary/20 transition-all">
                      <div className="cursor-pointer group" onClick={() => handleActionClick(t.best)}>
                        <p className="text-[10px] uppercase text-muted-foreground font-black tracking-tight mb-1">{t.best}</p>
                        <p className="text-sm font-black text-primary group-hover:translate-x-1 transition-transform">Delhi (450) 🟢</p>
                      </div>
                      <div className="text-right cursor-pointer group" onClick={() => handleActionClick(t.worst)}>
                        <p className="text-[10px] uppercase text-muted-foreground font-black tracking-tight mb-1">{t.worst}</p>
                        <p className="text-sm font-black text-destructive group-hover:-translate-x-1 transition-transform">Bihar (95) 🔴</p>
                      </div>
                    </div>
                    <div 
                      className="p-4 rounded-xl border border-dashed border-primary/40 text-center bg-primary/5 cursor-pointer hover:bg-primary/10 transition-all"
                      onClick={() => handleActionClick(t.unStandard)}
                    >
                       <p className="text-xs uppercase text-primary font-black tracking-widest">{t.unStandard}: {data.nationalPolicePopulationRatioTarget}</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <DisasterResponseTimes items={data.averageDisasterResponseTimes || []} title={t.responseTimes} labels={t} onRowClick={handleActionClick} />
          </div>

          <div className="space-y-8">
            <BorderSecurity borders={data.borderSecurityStatus} title={t.borderSecurity} labels={t} onBorderClick={handleActionClick} />
            <InvestigationStats stats={data.investigationAgencyStatus} title={t.investigationStats} labels={t} onStatClick={handleActionClick} />
            
            {/* Female Police Stats box */}
            <Card className="border-primary/20 bg-card/40 backdrop-blur-sm shadow-xl hover:border-primary/40 transition-all">
               <CardHeader>
                 <CardTitle className="font-headline text-xl flex items-center gap-3 text-primary uppercase tracking-tight">
                   <Users className="w-6 h-6 active-icon" onClick={() => handleActionClick("Gender Diversity Icon")} />
                   Female Police %
                 </CardTitle>
               </CardHeader>
               <div className="px-6 pb-6 space-y-6">
                 <div 
                  className="p-6 rounded-xl bg-primary/5 border border-primary/20 cursor-pointer hover:bg-primary/10 transition-all group"
                  onClick={() => handleActionClick(t.nationalAvg)}
                 >
                    <p className="text-[10px] uppercase text-muted-foreground font-black tracking-[0.2em] mb-2 border-l-2 border-primary pl-2">{t.nationalAvg}</p>
                    <p className="text-4xl font-black text-primary group-hover:scale-105 transition-transform">{data.nationalFemalePolicePercentAvg}%</p>
                 </div>
                 <div className="grid grid-cols-2 gap-4 text-[10px] font-black uppercase">
                    <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 cursor-pointer hover:bg-primary/20 transition-all" onClick={() => handleActionClick(t.best)}>
                       <p className="text-primary tracking-tight">{t.best}: Delhi (15.6%) 🟢</p>
                    </div>
                    <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 cursor-pointer hover:bg-destructive/20 transition-all" onClick={() => handleActionClick(t.worst)}>
                       <p className="text-destructive tracking-tight">{t.worst}: UP (8.5%) 🔴</p>
                    </div>
                 </div>
                 <div className="p-4 border-t border-primary/10 text-center">
                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{t.govtTarget}: 20%</p>
                 </div>
               </div>
            </Card>

            <MartyrsMemorial title={t.martyrsMemorial} labels={t} onActionClick={handleActionClick} />

            <Card className="border-primary/20 bg-card/40 backdrop-blur-sm shadow-xl">
               <CardHeader>
                 <CardTitle className="font-headline text-xl flex items-center gap-3 uppercase tracking-tight text-primary">
                   <History className="w-6 h-6 active-icon" onClick={() => handleActionClick(t.historicalTrends)} />
                   {t.historicalTrends}
                 </CardTitle>
               </CardHeader>
               <div className="px-6 pb-6 space-y-4">
                 <div className="flex justify-between text-[10px] uppercase text-muted-foreground font-black tracking-[0.3em] border-b border-primary/30 pb-4 mb-2">
                   <span>Year</span>
                   <span>Western</span>
                   <span>Eastern</span>
                   <span>Northern</span>
                 </div>
                 {data.historicalInfiltrationData?.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="flex justify-between text-sm py-4 border-b border-white/5 last:border-0 hover:bg-primary/10 transition-all px-4 rounded-lg cursor-pointer group active:scale-95"
                      onClick={() => handleActionClick(`Trend: ${item.year}`)}
                    >
                      <span className="font-black text-primary group-hover:scale-110 transition-transform uppercase tracking-tighter">{item.year}</span>
                      <span className="text-destructive font-black group-hover:animate-pulse">{item.western}</span>
                      <span className="text-yellow-400 font-black">{item.eastern}</span>
                      <span className="text-primary font-black">{item.northern}</span>
                    </div>
                 ))}
               </div>
            </Card>
          </div>
        </div>

        {/* Footer info boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-primary/20">
           <div className="flex items-center gap-5 p-6 bg-primary/5 rounded-2xl border border-primary/20 shadow-inner group cursor-pointer hover:bg-primary/10 transition-all" onClick={() => handleActionClick(t.liveDataActive)}>
             <div className="w-4 h-4 rounded-full bg-primary animate-ping" />
             <div>
               <p className="font-black text-primary text-xs uppercase tracking-[0.2em]">{t.liveDataActive}</p>
               <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Secure Link to Command Center</p>
             </div>
           </div>
           <div className="flex items-center gap-5 p-6 bg-white/5 rounded-2xl border border-white/10 shadow-inner group cursor-pointer hover:bg-white/10 transition-all" onClick={() => handleActionClick(t.personnelGrowth)}>
             <TrendingUp className="w-8 h-8 text-primary group-hover:scale-125 transition-transform" />
             <div>
               <p className="font-black text-xs uppercase tracking-[0.2em] text-white/90">{t.personnelGrowth}: 0.8%</p>
               <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">Combined Average of All Forces</p>
             </div>
           </div>
           <div className="flex items-center justify-center text-[10px] text-muted-foreground font-black uppercase tracking-[0.4em] opacity-40 text-center flex-col gap-2">
             <span>© 2026 {t.dashboardTitle} Command & Control</span>
             <span className="text-primary opacity-60">{t.govtOfIndia}</span>
           </div>
        </div>
      </main>
    </div>
  );
}
