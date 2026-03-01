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

  const handleIconClick = (actionName: string) => {
    toast({
      title: `${actionName} Protocol Initiated`,
      description: "Establishing secure connection to command center...",
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-12 selection:bg-primary selection:text-background font-body">
      {/* Header / Nav */}
      <header className="border-b border-primary/20 bg-card/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer" onClick={() => handleIconClick("Home")}>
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
                className="text-muted-foreground hover:text-primary hover:bg-primary/10 flex items-center gap-2 px-3 font-bold"
                onClick={() => handleIconClick(nav.name)}
              >
                <nav.icon className="w-4 h-4" />
                {nav.name}
              </Button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="hidden lg:flex items-center px-4 py-1.5 bg-primary/5 border border-primary/20 rounded-md text-xs font-black text-primary mr-2 uppercase tracking-tighter">
                📅 {data.currentDate}
              </div>
              <Button variant="ghost" size="icon" className="active-icon" onClick={() => handleIconClick("Notifications")}>
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="active-icon" onClick={() => handleIconClick("Messages")}>
                <MessageSquare className="w-5 h-5" />
              </Button>
              <div className="h-8 w-px bg-white/10 mx-2" />
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-primary uppercase">एडमिन पैनल</p>
                <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">कमांड एंड कंट्रोल</p>
              </div>
              <div 
                className="w-10 h-10 ml-2 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold cursor-pointer hover:bg-primary hover:text-background transition-all"
                onClick={() => handleIconClick("Profile")}
              >
                👤
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Search & Actions */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div className="flex flex-1 w-full gap-2">
            <div className="relative w-full max-w-xl group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input className="pl-12 h-12 bg-card border-primary/10 focus:border-primary/50 focus:ring-primary/50 transition-all font-medium" placeholder="बल/यूनिट/जवान/स्थान खोजें..." />
            </div>
            <Select defaultValue="all">
              <SelectTrigger className="w-[180px] h-12 bg-card border-primary/10">
                <Filter className="w-4 h-4 mr-2 text-primary" />
                <SelectValue placeholder="फ़िल्टर: सभी बल" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">सभी बल</SelectItem>
                <SelectItem value="police">पुलिस</SelectItem>
                <SelectItem value="bsf">BSF</SelectItem>
                <SelectItem value="crpf">CRPF</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-wrap gap-2">
            <DataEntryForm />
            <Button size="sm" variant="outline" className="border-primary/10 hover:border-primary/50 font-bold" onClick={() => handleIconClick("Recruitment")}>
              <UserCheck className="w-4 h-4 mr-2 text-primary" /> भर्ती अभियान
            </Button>
            <Button size="sm" variant="outline" className="border-primary/10 hover:border-primary/50 font-bold" onClick={() => handleIconClick("Air Assets")}>
              <Plane className="w-4 h-4 mr-2 text-primary" /> हेलिकॉप्टर ट्रैकिंग
            </Button>
            <Button size="sm" variant="outline" className="border-primary/10 hover:border-primary/50 font-bold" onClick={() => handleIconClick("Assessment")}>
              <BarChart3 className="w-4 h-4 mr-2 text-primary" /> सुरक्षा मूल्यांकन
            </Button>
            <Button size="sm" variant="outline" className="border-primary/30 bg-primary/5 text-primary hover:bg-primary/20 font-bold" onClick={() => handleIconClick("Emergency")}>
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
            onClick={() => handleIconClick("Personnel Stats")}
          />
          <StatCard 
            title="Police Stations (पुलिस थाने)"
            value={data.mainMetrics.policeStations.toLocaleString()}
            subtitle={`▲ ${data.mainMetrics.newPoliceStationsThisYear} नए इस वर्ष`}
            icon={MapPin}
            trend="आधुनिकीकरण जारी"
            trendType="up"
            onClick={() => handleIconClick("Station Locations")}
          />
          <StatCard 
            title="Border Posts (सीमा चौकियां)"
            value={data.mainMetrics.borderPosts.toLocaleString()}
            subtitle="सक्रिय चौकियां"
            icon={Crosshair}
            trend="पूर्ण सुरक्षा"
            trendType="up"
            onClick={() => handleIconClick("Border Security Details")}
          />
          <StatCard 
            title="Air Assets (विमान/हेलि)"
            value={data.mainMetrics.aircraftHelicopters}
            subtitle={`▲ ${data.mainMetrics.newAircraftThisYear} नई शामिल`}
            icon={Plane}
            trend="तकनीकी अपग्रेड"
            trendType="up"
            onClick={() => handleIconClick("Fleet Status")}
          />
        </div>

        {/* AI Section */}
        <section className="bg-primary/5 border border-primary/20 rounded-xl p-6 relative overflow-hidden group shadow-2xl">
          <div className="absolute top-0 left-0 w-1.5 h-full bg-primary" />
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
              <Card className="border-primary/10 hover:border-primary/30 transition-all bg-card/40 backdrop-blur-sm">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="font-headline text-xl flex items-center gap-3 text-primary">
                    <Activity className="w-6 h-6" />
                    🚨 आपदा प्रतिक्रिया बल (NDRF) स्थिति
                  </CardTitle>
                </CardHeader>
                <div className="px-6 pb-6 space-y-4">
                  <div className="p-4 bg-primary/10 rounded-lg border border-primary/20 mb-2">
                    <p className="text-xs font-black text-primary uppercase tracking-wider">NDRF टीम तैनाती: {data.ndrfDeployment.totalTeams} टीमें सक्रिय</p>
                  </div>
                  {data.ndrfDeployment.teamDeployments.map((team, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-white/5 rounded-md border border-white/5 hover:border-primary/20 hover:bg-primary/5 transition-all group cursor-pointer shadow-sm">
                      <div>
                        <p className="font-black text-sm group-hover:text-primary transition-colors">{team.region}</p>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-tight">{team.reason}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge variant="outline" className="font-mono text-primary border-primary/20 px-3">{team.teams} टीम</Badge>
                        <span className="text-xl hover:scale-125 transition-transform">{team.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Police Metrics comparison */}
              <Card className="border-primary/10 hover:border-primary/30 transition-all bg-card/40 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="font-headline text-xl flex items-center gap-3 text-primary">
                    <TrendingUp className="w-6 h-6" />
                    पुलिस जनसंख्या अनुपात (UN मानक)
                  </CardTitle>
                </CardHeader>
                <div className="px-6 pb-6 space-y-6">
                  <div className="grid grid-cols-1 gap-4">
                    <div className="p-5 rounded-lg bg-primary/5 border border-primary/20 hover:bg-primary/10 transition-all">
                       <p className="text-[10px] uppercase text-muted-foreground font-black tracking-[0.2em] mb-1">राष्ट्रीय औसत</p>
                       <p className="text-3xl font-black text-primary">{data.nationalPolicePopulationRatioAvg} <span className="text-xs font-normal">प्रति लाख</span></p>
                    </div>
                    <div className="flex justify-between items-center p-4 rounded-lg bg-white/5 border border-white/10">
                      <div>
                        <p className="text-[10px] uppercase text-muted-foreground font-black tracking-tight mb-1">सर्वश्रेष्ठ प्रदर्शन</p>
                        <p className="text-sm font-black text-primary">दिल्ली (450) 🟢</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-muted-foreground font-black tracking-tight mb-1 text-right">सबसे खराब</p>
                        <p className="text-sm font-black text-destructive">बिहार (95) 🔴</p>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg border border-dashed border-primary/40 text-center bg-primary/5">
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
            <Card className="border-primary/10 bg-card/40 backdrop-blur-sm">
               <CardHeader>
                 <CardTitle className="font-headline text-xl flex items-center gap-3 text-primary">
                   <Users className="w-6 h-6" />
                   महिला पुलिस प्रतिशत (लक्ष्य: 20%)
                 </CardTitle>
               </CardHeader>
               <div className="px-6 pb-6 space-y-6">
                 <div className="p-5 rounded-lg bg-primary/5 border border-primary/20">
                    <p className="text-[10px] uppercase text-muted-foreground font-black tracking-[0.2em] mb-1">राष्ट्रीय औसत</p>
                    <p className="text-3xl font-black text-primary">{data.nationalFemalePolicePercentAvg}%</p>
                 </div>
                 <div className="grid grid-cols-2 gap-3 text-[10px] font-black uppercase">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                       <p className="text-primary">सर्वश्रेष्ठ: दिल्ली (15.6%) 🟢</p>
                    </div>
                    <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                       <p className="text-destructive">सबसे खराब: UP (8.5%) 🔴</p>
                    </div>
                 </div>
               </div>
            </Card>

            <MartyrsMemorial />

            <Card className="border-primary/10 bg-card/40 backdrop-blur-sm">
               <CardHeader>
                 <CardTitle className="font-headline text-xl flex items-center gap-3">
                   <History className="w-6 h-6 text-primary" />
                   सीमा घुसपैठ ऐतिहासिक रुझान
                 </CardTitle>
               </CardHeader>
               <div className="px-6 pb-6 space-y-4">
                 <div className="flex justify-between text-[10px] uppercase text-muted-foreground font-black tracking-widest border-b border-primary/20 pb-3">
                   <span>वर्ष</span>
                   <span>पश्चिमी</span>
                   <span>पूर्वी</span>
                   <span>उत्तरी</span>
                 </div>
                 {data.historicalInfiltrationData?.map((item, idx) => (
                    <div key={idx} className="flex justify-between text-sm py-3 border-b border-white/5 last:border-0 hover:bg-primary/5 transition-all px-2 rounded-md cursor-pointer group">
                      <span className="font-black text-primary group-hover:scale-110 transition-transform">{item.year}</span>
                      <span className="text-destructive font-black">{item.western}</span>
                      <span className="text-yellow-400 font-black">{item.eastern}</span>
                      <span className="text-blue-400 font-black">{item.northern}</span>
                    </div>
                 ))}
               </div>
            </Card>
          </div>
        </div>

        {/* Footer info boxes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t border-primary/20">
           <div className="flex items-center gap-4 p-5 bg-primary/5 rounded-xl border border-primary/20 shadow-inner">
             <div className="w-3 h-3 rounded-full bg-primary animate-ping" />
             <div>
               <p className="font-black text-primary text-xs uppercase tracking-widest">लाइव डेटा सिंक सक्रिय</p>
               <p className="text-[10px] text-muted-foreground font-bold uppercase">कमांड सेंटर से सुरक्षित कनेक्शन</p>
             </div>
           </div>
           <div className="flex items-center gap-4 p-5 bg-white/5 rounded-xl border border-white/10 shadow-inner">
             <TrendingUp className="w-6 h-6 text-primary" />
             <div>
               <p className="font-black text-xs uppercase tracking-widest">वार्षिक जवान वृद्धि: 0.8%</p>
               <p className="text-[10px] text-muted-foreground font-bold uppercase">सभी बलों का संयुक्त औसत</p>
             </div>
           </div>
           <div className="flex items-center justify-center text-[10px] text-muted-foreground font-black uppercase tracking-widest opacity-40 text-center">
             © 2026 सुरक्षा प्रहरी कमांड एंड कंट्रोल सेंटर | भारत सरकार
           </div>
        </div>
      </main>
    </div>
  );
}