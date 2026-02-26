"use client";

import { type AdminProactiveSecurityAlertsOutput } from "@/ai/flows/admin-proactive-security-alerts-schemas";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AlertCircle, AlertTriangle, Info, Sparkles, Lightbulb } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

interface AIAlertsProps {
  alerts: AdminProactiveSecurityAlertsOutput | null;
  isLoading: boolean;
}

export function AIAlerts({ alerts, isLoading }: AIAlertsProps) {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-20 w-full" />
        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  if (!alerts) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <AlertCircle className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-headline font-semibold">Critical Alerts & Notifications</h3>
        </div>
        <div className="space-y-3">
          {alerts.alerts.map((alert, idx) => {
            const Icon = alert.type === "CRITICAL" ? AlertCircle : alert.type === "WARNING" ? AlertTriangle : Info;
            const variant = alert.type === "CRITICAL" ? "destructive" : "default";
            const borderClass = alert.type === "WARNING" ? "border-yellow-500/50 text-yellow-500 bg-yellow-500/5" : "";
            
            return (
              <Alert key={idx} variant={variant} className={borderClass}>
                <Icon className="h-4 w-4" />
                <AlertTitle className="flex items-center gap-2">
                  {alert.type}
                </AlertTitle>
                <AlertDescription>
                  {alert.message}
                </AlertDescription>
              </Alert>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-headline font-semibold">AI Insights</h3>
        </div>
        <div className="space-y-3">
          {alerts.specialSuggestions.map((suggestion, idx) => (
            <Card key={idx} className="bg-accent/5 border-accent/20">
              <CardHeader className="p-4 pb-2">
                <CardTitle className="text-sm font-bold flex items-center gap-2 text-accent">
                  <Lightbulb className="w-4 h-4" />
                  {suggestion.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {suggestion.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
