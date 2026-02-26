
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Shield, MapPin, AlertCircle } from "lucide-react";

interface BorderStatus {
  borderName: string;
  posts: number;
  personnelDeployed: number;
  infiltrationAttemptsMonthly: number;
  status: "🔴" | "🟡" | "🟢";
}

export function BorderSecurity({ borders }: { borders: BorderStatus[] }) {
  return (
    <Card className="border-accent/10 h-full">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Shield className="w-5 h-5 text-accent" />
          Border Security Status (सीमा सुरक्षा)
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {borders.map((border) => (
          <div key={border.borderName} className="p-4 rounded-lg bg-muted/20 border border-white/5 space-y-3 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-2 text-xl">{border.status}</div>
             <h4 className="font-bold text-accent">{border.borderName}</h4>
             <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="space-y-1">
                  <p className="text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Posts
                  </p>
                  <p className="font-bold">{border.posts.toLocaleString()}</p>
                </div>
                <div className="space-y-1">
                  <p className="text-muted-foreground flex items-center gap-1">
                    <Shield className="w-3 h-3" /> Personnel
                  </p>
                  <p className="font-bold">{border.personnelDeployed.toLocaleString()}</p>
                </div>
                <div className="space-y-1 col-span-2 border-t border-white/5 pt-2">
                  <p className="text-muted-foreground flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> Monthly Infiltration Attempts
                  </p>
                  <p className={border.infiltrationAttemptsMonthly > 10 ? "text-red-500 font-bold" : "font-bold"}>
                    {border.infiltrationAttemptsMonthly}
                  </p>
                </div>
             </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
