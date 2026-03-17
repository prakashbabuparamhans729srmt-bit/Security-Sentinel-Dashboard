
"use client";

import { type AdminProactiveSecurityAlertsOutput } from "@/ai/flows/admin-proactive-security-alerts-schemas";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AlertCircle, AlertTriangle, Info, Sparkles, Lightbulb, ChevronRight } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";

interface AIAlertsProps {
  alerts: AdminProactiveSecurityAlertsOutput | null;
  isLoading: boolean;
  labels: Record<string, string>;
}

export function AIAlerts({ alerts, isLoading, labels }: AIAlertsProps) {
  const { toast } = useToast();

  const handleAlertClick = (message: string) => {
    toast({
      title: "Alert Analysis Initiated",
      description: `Reviewing: ${message.substring(0, 40)}...`,
    });
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Skeleton className="h-24 w-full bg-white/5" />
          <Skeleton className="h-24 w-full bg-white/5" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-40 w-full bg-white/5" />
        </div>
      </div>
    );
  }

  if (!alerts) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-headline font-bold text-primary uppercase tracking-tight">{labels.aiInsights}</h3>
          </div>
          <span className="text-[10px] font-bold text-muted-foreground border border-white/10 px-2 py-1 rounded">AI ENGINE V2.5</span>
        </div>
        <div className="space-y-3">
          {alerts.alerts.map((alert, idx) => {
            const Icon = alert.type === "CRITICAL" ? AlertCircle : alert.type === "WARNING" ? AlertTriangle : Info;
            const isCritical = alert.type === "CRITICAL";
            
            return (
              <Alert 
                key={idx} 
                variant={isCritical ? "destructive" : "default"} 
                className={`group cursor-pointer hover:translate-x-1 transition-all border-l-4 ${
                  alert.type === "WARNING" 
                    ? "border-yellow-500/50 text-yellow-500 bg-yellow-500/5 hover:border-yellow-500" 
                    : isCritical 
                      ? "border-destructive/50 hover:border-destructive" 
                      : "border-primary/50 text-primary bg-primary/5 hover:border-primary"
                }`}
                onClick={() => handleAlertClick(alert.message)}
              >
                <Icon className="h-4 w-4" />
                <div className="flex justify-between items-start w-full pr-4">
                  <div>
                    <AlertTitle className="flex items-center gap-2 font-bold text-xs mb-1">
                      {alert.type} INTELLIGENCE
                    </AlertTitle>
                    <AlertDescription className="text-sm font-medium leading-relaxed opacity-90">
                      {alert.message}
                    </AlertDescription>
                  </div>
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Alert>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary animate-pulse" />
          <h3 className="text-lg font-headline font-bold text-primary uppercase tracking-tight">{labels.strategicInsights}</h3>
        </div>
        <div className="space-y-3">
          {alerts.specialSuggestions.map((suggestion, idx) => (
            <Card 
              key={idx} 
              className="bg-primary/5 border-primary/20 hover:border-primary transition-all cursor-pointer group active:scale-95"
              onClick={() => handleAlertClick(suggestion.title)}
            >
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-xs font-black flex items-center gap-2 text-primary uppercase">
                  <Lightbulb className="w-4 h-4 group-hover:scale-125 transition-transform" />
                  {suggestion.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                  {suggestion.description}
                </p>
                <div className="mt-3 flex justify-end">
                   <Badge variant="outline" className="text-[8px] border-primary/20 text-primary uppercase px-1">Execute Strategy</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
