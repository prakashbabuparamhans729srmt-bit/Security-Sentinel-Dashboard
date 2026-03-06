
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
  MessageSquare,
  FileText,
  Filter,
  Heart,
  BarChart3,
  Clock,
  LayoutDashboard,
  ShieldCheck,
  ClipboardList,
  Map as MapIcon,
  Crosshair
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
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
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => handleActionClick("Home Dashboard")}>
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center neon-glow group-hover:scale-110 transition-transform">
              <Shield className="w-8 h-8 text-background" />
            </div>
            <div>
              <h1 className="text-2xl font-headline font-bold leading-none text-primary tracking-tight">सुरक्षा प्रहरी</h1>
              <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] mt-1 font-black">SECURITY SENTINEL</p>
            </div>
          </div>
          
          <nav className="hidden xl:flex items-center gap-1">
            {[
              { name: "होम", icon: LayoutDashboard },
              { name: "पुलिस", icon: UserCheck },
              { name: "अर्धसैनिक", icon: Users },
              { name: "सीमा", icon: ShieldCheck },
              { name: "आपदा", icon: Activity },
              { name: "जांच", icon: Search },
              { name: "रिपोर्ट", icon: FileText },
              { name: "सेटिंग", icon: Settings }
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
                <p className="text-xs font-black text-primary uppercase">एडमिन पैनल</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">कमांड एंड कंट्रोल</p>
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
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input className="pl-12 h-12 bg-background/50 border-primary/10 focus:border-primary/50 focus:ring-primary/50 transition-all font-medium text-primary placeholder:text-muted-foreground" placeholder="बल/यूनिट/जवान/स्थान खोजें..." />
            </div>
            <Select defaultValue="all" onValueChange={(val) => handleActionClick(`Filter: ${val}`)}>
              <SelectTrigger className="w-[200px] h-12 bg-background/50 border-primary/10 text-primary font-bold">
                <Filter className="w-4 h-4 mr-2 text-primary" />
                <SelectValue placeholder="फ़िल्टर: सभी बल" />
              </SelectTrigger>
              <SelectContent className="bg-card border-primary/20">
                <SelectItem value="all">सभी बल</SelectItem>
                <SelectItem value="police">पुलिस</SelectItem>
                <SelectItem value="bsf">BSF</SelectItem>
                <SelectItem value="crpf">CRPF</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-wrap gap-2">
            <DataEntryForm />
            <Button size="sm" variant="outline" className="border-primary/20 hover:border-primary bg-background/30 font-black uppercase text-[10px] tracking-widest" onClick={() => handleActionClick("Recruitment Drive")}>
              <UserCheck className="w-4 h-4 mr-2 text-primary" /> भर्ती अभियान
            </Button>
            <Button size="sm" variant="outline" className="border-primary/20 hover:border-primary bg-background/30 font-black uppercase text-[10px] tracking-widest" onClick={() => handleActionClick("Air Fleet Tracking")}>
              <Plane className="w-4 h-4 mr-2 text-primary" /> हेलिकॉप्टर ट्रैकिंग
            </Button>
            <Button size="sm" variant="outline" className="border-primary/20 hover:border-primary bg-background/30 font-black uppercase text-[10px] tracking-widest" onClick={() => handleActionClick("Security Risk Assessment")}>
              <BarChart3 className="w-4 h-4 mr-2 text-primary" /> सुरक्षा मूल्यांकन
            </Button>
            <Button size="sm" variant="outline" className="border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 font-black uppercase text-[10px] tracking-widest" onClick={() => handleActionClick("Disaster Response Alert")}>
              <Zap className="w-4 h-4 mr-2 animate-bounce" /> आपदा अलर्ट
            </Button>
          </div>
        </div>

        {/* Top Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard 
            title="Total Personnel (कुल जवान)"
            value={(data.mainMetrics.totalPersonnel / 100000).toFixed(1) + " लाख"}
            subtitle="सभी सुरक्षा बल"
            icon={Users}
            trend="+0.5% वृद्धि"
            trendType="up"
            onClick={() => handleActionClick("Personnel Breakdown")}
          />
          <StatCard 
            title="Police Stations (पुलिस थाने)"
            value={data.mainMetrics.policeStations.toLocaleString()}
            subtitle={`▲ ${data.mainMetrics.newPoliceStationsThisYear} नए इस वर्ष`}
            icon={MapPin}
            trend="आधुनिकीकरण जारी"
            trendType="up"
            onClick={() => handleActionClick("Station Network Analysis")}
          />
          <StatCard 
            title="Border Posts (सीमा चौकियां)"
            value={data.mainMetrics.borderPosts.toLocaleString()}
            subtitle="सक्रिय चौकियां"
            icon={Crosshair}
            trend="पूर्ण सुरक्षा"
            trendType="up"
            onClick={() => handleActionClick("Border Sector Intelligence")}
          />
          <StatCard 
            title="Air Assets (विमान/हेलि)"
            value={data.mainMetrics.aircraftHelicopters}
            subtitle={`▲ ${data.mainMetrics.newAircraftThisYear} नई शामिल`}
            icon={Plane}
            trend="तकनीकी अपग्रेड"
            trendType="up"
            onClick={() => handleActionClick("Air Wing Maintenance Status")}
          />
        </div>

        {/* AI Section */}
        <section className="bg-primary/5 border border-primary/20 rounded-2xl p-8 relative overflow-hidden group shadow-[0_0_50px_rgba(7,241,214,0.05)] transition-all hover:shadow-[0_0_50px_rgba(7,241,214,0.1)]">
          <div className="absolute top-0 left-0 w-2 h-full bg-primary animate-pulse" />
          <AIAlerts alerts={aiAlerts} isLoading={loadingAI} />
        </section>

        {/* Geographic & Tables */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          <div className="xl:col-span-2 space-y-8">
            <GeographicView deployments={data.geographicDeployments} />
            <ForceTable forces={data.forceDetails} />
            <StatePoliceTable states={data.statePoliceStatus} />
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* NDRF Section */}
              <Card className="border-primary/20 hover:border-primary/40 transition-all bg-card/40 backdrop-blur-sm shadow-xl">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="font-headline text-xl flex items-center gap-3 text-primary uppercase tracking-tight">
                    <Activity className="w-6 h-6 animate-pulse" />
                    🚨 आपदा प्रतिक्रिया बल (NDRF)
                  </CardTitle>
                  <Badge variant="outline" className="border-primary/20 text-primary uppercase text-[10px] font-black">{data.ndrfDeployment.totalTeams} टीमें तैनात</Badge>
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
                        <Badge variant="outline" className="font-mono text-primary border-primary/20 px-3 bg-primary/5">{team.teams} टीम</Badge>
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
                    <TrendingUp className="w-6 h-6" />
                    पुलिस जनसंख्या अनुपात
                  </CardTitle>
                </CardHeader>
                <div className="px-6 pb-6 space-y-6">
                  <div className="grid grid-cols-1 gap-4">
                    <div 
                      className="p-6 rounded-xl bg-primary/5 border border-primary/20 hover:bg-primary/10 transition-all group cursor-pointer"
                      onClick={() => handleActionClick("National Average Data")}
                    >
                       <p className="text-[10px] uppercase text-muted-foreground font-black tracking-[0.2em] mb-2 border-l-2 border-primary pl-2">राष्ट्रीय औसत</p>
                       <p className="text-4xl font-black text-primary group-hover:scale-105 transition-transform">{data.nationalPolicePopulationRatioAvg} <span className="text-xs font-normal">प्रति लाख</span></p>
                    </div>
                    <div className="flex justify-between items-center p-5 rounded-xl bg-white/5 border border-white/10 hover:border-primary/20 transition-all">
                      <div className="cursor-pointer group" onClick={() => handleActionClick("Top State: Delhi")}>
                        <p className="text-[10px] uppercase text-muted-foreground font-black tracking-tight mb-1">सर्वश्रेष्ठ प्रदर्शन</p>
                        <p className="text-sm font-black text-primary group-hover:translate-x-1 transition-transform">दिल्ली (450) 🟢</p>
                      </div>
                      <div className="text-right cursor-pointer group" onClick={() => handleActionClick("Low State: Bihar")}>
                        <p className="text-[10px] uppercase text-muted-foreground font-black tracking-tight mb-1">सबसे खराब</p>
                        <p className="text-sm font-black text-destructive group-hover:-translate-x-1 transition-transform">बिहार (95) 🔴</p>
                      </div>
                    </div>
                    <div 
                      className="p-4 rounded-xl border border-dashed border-primary/40 text-center bg-primary/5 cursor-pointer hover:bg-primary/10 transition-all"
                      onClick={() => handleActionClick("UN Standard Guidelines")}
                    >
                       <p className="text-xs uppercase text-primary font-black tracking-widest">लक्ष्य: {data.nationalPolicePopulationRatioTarget} प्रति लाख (UN मानक)</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <DisasterResponseTimes items={data.averageDisasterResponseTimes || []} />
          </div>

          <div className="space-y-8">
            <BorderSecurity borders={data.borderSecurityStatus} />
            <InvestigationStats stats={data.investigationAgencyStatus} />
            
            {/* Female Police Stats box */}
            <Card className="border-primary/20 bg-card/40 backdrop-blur-sm shadow-xl hover:border-primary/40 transition-all">
               <CardHeader>
                 <CardTitle className="font-headline text-xl flex items-center gap-3 text-primary uppercase tracking-tight">
                   <Users className="w-6 h-6" />
                   महिला पुलिस प्रतिशत
                 </CardTitle>
               </CardHeader>
               <div className="px-6 pb-6 space-y-6">
                 <div 
                  className="p-6 rounded-xl bg-primary/5 border border-primary/20 cursor-pointer hover:bg-primary/10 transition-all group"
                  onClick={() => handleActionClick("National Gender Diversity Report")}
                 >
                    <p className="text-[10px] uppercase text-muted-foreground font-black tracking-[0.2em] mb-2 border-l-2 border-primary pl-2">राष्ट्रीय औसत</p>
                    <p className="text-4xl font-black text-primary group-hover:scale-105 transition-transform">{data.nationalFemalePolicePercentAvg}%</p>
                 </div>
                 <div className="grid grid-cols-2 gap-4 text-[10px] font-black uppercase">
                    <div className="p-4 rounded-xl bg-primary/10 border border-primary/30 cursor-pointer hover:bg-primary/20 transition-all" onClick={() => handleActionClick("Top Gender: Delhi")}>
                       <p className="text-primary tracking-tight">सर्वश्रेष्ठ: दिल्ली (15.6%) 🟢</p>
                    </div>
                    <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 cursor-pointer hover:bg-destructive/20 transition-all" onClick={() => handleActionClick("Low Gender: UP")}>
                       <p className="text-destructive tracking-tight">सबसे खराब: UP (8.5%) 🔴</p>
                    </div>
                 </div>
                 <div className="p-4 border-t border-primary/10 text-center">
                    <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">लक्ष्य: 20% (सरकारी लक्ष्य)</p>
                 </div>
               </div>
            </Card>

            <MartyrsMemorial />

            <Card className="border-primary/20 bg-card/40 backdrop-blur-sm shadow-xl">
               <CardHeader>
                 <CardTitle className="font-headline text-xl flex items-center gap-3 uppercase tracking-tight">
                   <History className="w-6 h-6 text-primary" />
                   सीमा घुसपैठ ऐतिहासिक रुझान
                 </CardTitle>
               </CardHeader>
               <div className="px-6 pb-6 space-y-4">
                 <div className="flex justify-between text-[10px] uppercase text-muted-foreground font-black tracking-[0.3em] border-b border-primary/30 pb-4 mb-2">
                   <span>वर्ष</span>
                   <span>पश्चिमी</span>
                   <span>पूर्वी</span>
                   <span>उत्तरी</span>
                 </div>
                 {data.historicalInfiltrationData?.map((item, idx) => (
                    <div 
                      key={idx} 
                      className="flex justify-between text-sm py-4 border-b border-white/5 last:border-0 hover:bg-primary/10 transition-all px-4 rounded-lg cursor-pointer group active:scale-95"
                      onClick={() => handleActionClick(`Trend Analysis: ${item.year}`)}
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
           <div className="flex items-center gap-5 p-6 bg-primary/5 rounded-2xl border border-primary/20 shadow-inner group cursor-pointer hover:bg-primary/10 transition-all" onClick={() => handleActionClick("Sync Status Check")}>
             <div className="w-4 h-4 rounded-full bg-primary animate-ping" />
             <div>
               <p className="font-black text-primary text-xs uppercase tracking-[0.2em]">लाइव डेटा सिंक सक्रिय</p>
               <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">कमांड सेंटर से सुरक्षित कनेक्शन</p>
             </div>
           </div>
           <div className="flex items-center gap-5 p-6 bg-white/5 rounded-2xl border border-white/10 shadow-inner group cursor-pointer hover:bg-white/10 transition-all" onClick={() => handleActionClick("Annual Personnel Growth Chart")}>
             <TrendingUp className="w-8 h-8 text-primary group-hover:scale-125 transition-transform" />
             <div>
               <p className="font-black text-xs uppercase tracking-[0.2em] text-white/90">वार्षिक जवान वृद्धि: 0.8%</p>
               <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest">सभी बलों का संयुक्त औसत</p>
             </div>
           </div>
           <div className="flex items-center justify-center text-[10px] text-muted-foreground font-black uppercase tracking-[0.4em] opacity-40 text-center flex-col gap-2">
             <span>© 2026 सुरक्षा प्रहरी कमांड एंड कंट्रोल सेंटर</span>
             <span className="text-primary opacity-60">भारत सरकार</span>
           </div>
        </div>
      </main>
    </div>
  );
}
